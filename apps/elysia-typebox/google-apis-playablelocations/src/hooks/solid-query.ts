import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV3LogImpressionsKey() {
  return ['v3:logImpressions'] as const
}

export function getV3LogPlayerReportsKey() {
  return ['v3:logPlayerReports'] as const
}

export function getV3SamplePlayableLocationsKey() {
  return ['v3:samplePlayableLocations'] as const
}

export function getPostV3LogImpressionsMutationKey() {
  return ['v3:logImpressions', '/v3:logImpressions', 'POST'] as const
}

export function getPostV3LogImpressionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v3:logImpressions']['post']>[0]
      options?: Parameters<(typeof client)['v3:logImpressions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogImpressionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v3:logImpressions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3LogImpressions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v3:logImpressions']['post']>[0]
            options?: Parameters<(typeof client)['v3:logImpressions']['post']>[1]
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
    const mutationDefaults = getPostV3LogImpressionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV3LogPlayerReportsMutationKey() {
  return ['v3:logPlayerReports', '/v3:logPlayerReports', 'POST'] as const
}

export function getPostV3LogPlayerReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v3:logPlayerReports']['post']>[0]
      options?: Parameters<(typeof client)['v3:logPlayerReports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogPlayerReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v3:logPlayerReports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3LogPlayerReports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v3:logPlayerReports']['post']>[0]
            options?: Parameters<(typeof client)['v3:logPlayerReports']['post']>[1]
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
    const mutationDefaults = getPostV3LogPlayerReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV3SamplePlayableLocationsMutationKey() {
  return ['v3:samplePlayableLocations', '/v3:samplePlayableLocations', 'POST'] as const
}

export function getPostV3SamplePlayableLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[0]
      options?: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SamplePlayableLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v3:samplePlayableLocations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3SamplePlayableLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[0]
            options?: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[1]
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
    const mutationDefaults = getPostV3SamplePlayableLocationsMutationOptions<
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
