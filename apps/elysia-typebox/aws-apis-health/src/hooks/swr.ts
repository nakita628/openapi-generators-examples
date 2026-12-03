import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeAffectedEntitiesKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEntityAggregatesKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEventAggregatesKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEventDetailsKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEventTypesKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEventsKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEvents'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeEventsForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization'] as const
}

export function getXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization'] as const
}

export function getXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization'] as const
}

export function getXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationKey() {
  return ['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization'] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeAffectedEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEntityAggregatesKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEntityAggregates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEntityAggregatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventAggregatesKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEventAggregates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEventAggregatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventDetailsKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEventDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEventDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventTypesKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEventTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEventTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventsKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEvents',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEvents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventsForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeEventsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSHealth20160804DescribeEventsForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
