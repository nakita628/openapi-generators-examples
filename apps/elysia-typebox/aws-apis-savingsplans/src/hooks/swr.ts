import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostCreateSavingsPlanKey() {
  return ['CreateSavingsPlan', '/CreateSavingsPlan', 'POST'] as const
}

export function usePostCreateSavingsPlan<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateSavingsPlan.post>[0]
      options?: Parameters<typeof client.CreateSavingsPlan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSavingsPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateSavingsPlan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateSavingsPlan.post>[0]
        options?: Parameters<typeof client.CreateSavingsPlan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateSavingsPlan.post>[0]
            options?: Parameters<typeof client.CreateSavingsPlan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateSavingsPlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteQueuedSavingsPlanKey() {
  return ['DeleteQueuedSavingsPlan', '/DeleteQueuedSavingsPlan', 'POST'] as const
}

export function usePostDeleteQueuedSavingsPlan<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[0]
      options?: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteQueuedSavingsPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteQueuedSavingsPlan.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[0]
        options?: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[0]
            options?: Parameters<typeof client.DeleteQueuedSavingsPlan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteQueuedSavingsPlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSavingsPlanRatesKey() {
  return ['DescribeSavingsPlanRates', '/DescribeSavingsPlanRates', 'POST'] as const
}

export function usePostDescribeSavingsPlanRates<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeSavingsPlanRates.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlanRates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSavingsPlanRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeSavingsPlanRates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeSavingsPlanRates.post>[0]
        options?: Parameters<typeof client.DescribeSavingsPlanRates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeSavingsPlanRates.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlanRates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeSavingsPlanRates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSavingsPlansKey() {
  return ['DescribeSavingsPlans', '/DescribeSavingsPlans', 'POST'] as const
}

export function usePostDescribeSavingsPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeSavingsPlans.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSavingsPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeSavingsPlans.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeSavingsPlans.post>[0]
        options?: Parameters<typeof client.DescribeSavingsPlans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeSavingsPlans.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeSavingsPlans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSavingsPlansOfferingRatesKey() {
  return [
    'DescribeSavingsPlansOfferingRates',
    '/DescribeSavingsPlansOfferingRates',
    'POST',
  ] as const
}

export function usePostDescribeSavingsPlansOfferingRates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSavingsPlansOfferingRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferingRates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[0]
        options?: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlansOfferingRates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeSavingsPlansOfferingRates.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSavingsPlansOfferingsKey() {
  return ['DescribeSavingsPlansOfferings', '/DescribeSavingsPlansOfferings', 'POST'] as const
}

export function usePostDescribeSavingsPlansOfferings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[0]
      options?: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSavingsPlansOfferingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeSavingsPlansOfferings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[0]
        options?: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[0]
            options?: Parameters<typeof client.DescribeSavingsPlansOfferings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeSavingsPlansOfferings.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTagsForResourceKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function usePostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTagsForResource.post>[0]
        options?: Parameters<typeof client.ListTagsForResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTagsForResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagResourceKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function usePostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TagResource.post>[0]
        options?: Parameters<typeof client.TagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagResourceKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function usePostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UntagResource.post>[0]
        options?: Parameters<typeof client.UntagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UntagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
