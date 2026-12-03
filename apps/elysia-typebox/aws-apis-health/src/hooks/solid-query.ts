import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeAffectedEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEntityAggregatesMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEntityAggregatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEntityAggregatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEntityAggregates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeEntityAggregatesMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEventAggregatesMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventAggregatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEventAggregatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEventAggregates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeEventAggregatesMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEventDetailsMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEventDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEventDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']>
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSHealth20160804DescribeEventDetailsMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEventTypesMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEventTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEventTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']>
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSHealth20160804DescribeEventTypesMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEventsMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEvents',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSHealth_20160804.DescribeEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSHealth20160804DescribeEventsMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeEventsForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeEventsForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSHealth20160804DescribeEventsForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeEventsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeEventsForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    '/#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization']['post']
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
      getPostXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationMutationOptions<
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
