import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCreateSavingsPlanKey() {
  return ['CreateSavingsPlan'] as const
}

export function getDeleteQueuedSavingsPlanKey() {
  return ['DeleteQueuedSavingsPlan'] as const
}

export function getDescribeSavingsPlanRatesKey() {
  return ['DescribeSavingsPlanRates'] as const
}

export function getDescribeSavingsPlansKey() {
  return ['DescribeSavingsPlans'] as const
}

export function getDescribeSavingsPlansOfferingRatesKey() {
  return ['DescribeSavingsPlansOfferingRates'] as const
}

export function getDescribeSavingsPlansOfferingsKey() {
  return ['DescribeSavingsPlansOfferings'] as const
}

export function getListTagsForResourceKey() {
  return ['ListTagsForResource'] as const
}

export function getTagResourceKey() {
  return ['TagResource'] as const
}

export function getUntagResourceKey() {
  return ['UntagResource'] as const
}

export function getPostCreateSavingsPlanMutationKey() {
  return ['CreateSavingsPlan', '/CreateSavingsPlan', 'POST'] as const
}

export function getPostCreateSavingsPlanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateSavingsPlan.post>[0]
      options?: Parameters<typeof client.CreateSavingsPlan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSavingsPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateSavingsPlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSavingsPlan<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateSavingsPlan.post>[0]
            options?: Parameters<typeof client.CreateSavingsPlan.post>[1]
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
    const mutationDefaults = getPostCreateSavingsPlanMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteQueuedSavingsPlanMutationKey() {
  return ['DeleteQueuedSavingsPlan', '/DeleteQueuedSavingsPlan', 'POST'] as const
}

export function getPostDeleteQueuedSavingsPlanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[0]
      options?: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteQueuedSavingsPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteQueuedSavingsPlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteQueuedSavingsPlan<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[0]
            options?: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[1]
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
    const mutationDefaults = getPostDeleteQueuedSavingsPlanMutationOptions<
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

export function getPostDescribeSavingsPlanRatesMutationKey() {
  return ['DescribeSavingsPlanRates', '/DescribeSavingsPlanRates', 'POST'] as const
}

export function getPostDescribeSavingsPlanRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeSavingsPlanRates.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlanRates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSavingsPlanRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeSavingsPlanRates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSavingsPlanRates<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeSavingsPlanRates.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlanRates.post>[1]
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
    const mutationDefaults = getPostDescribeSavingsPlanRatesMutationOptions<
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

export function getPostDescribeSavingsPlansMutationKey() {
  return ['DescribeSavingsPlans', '/DescribeSavingsPlans', 'POST'] as const
}

export function getPostDescribeSavingsPlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeSavingsPlans.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSavingsPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeSavingsPlans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSavingsPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeSavingsPlans.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlans.post>[1]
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
    const mutationDefaults = getPostDescribeSavingsPlansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeSavingsPlansOfferingRatesMutationKey() {
  return [
    'DescribeSavingsPlansOfferingRates',
    '/DescribeSavingsPlansOfferingRates',
    'POST',
  ] as const
}

export function getPostDescribeSavingsPlansOfferingRatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSavingsPlansOfferingRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeSavingsPlansOfferingRates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSavingsPlansOfferingRates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[1]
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
    const mutationDefaults = getPostDescribeSavingsPlansOfferingRatesMutationOptions<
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

export function getPostDescribeSavingsPlansOfferingsMutationKey() {
  return ['DescribeSavingsPlansOfferings', '/DescribeSavingsPlansOfferings', 'POST'] as const
}

export function getPostDescribeSavingsPlansOfferingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSavingsPlansOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeSavingsPlansOfferings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSavingsPlansOfferings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[1]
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
    const mutationDefaults = getPostDescribeSavingsPlansOfferingsMutationOptions<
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

export function getPostListTagsForResourceMutationKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function getPostListTagsForResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTagsForResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListTagsForResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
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
    const mutationDefaults = getPostListTagsForResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagResourceMutationKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function getPostTagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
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
    const mutationDefaults = getPostTagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUntagResourceMutationKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function getPostUntagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UntagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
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
    const mutationDefaults = getPostUntagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
