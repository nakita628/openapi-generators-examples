import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getRealtimeContactAnalysisKey() {
  return ['realtime-contact-analysis'] as const
}

export function getPostRealtimeContactAnalysisAnalysisSegmentsMutationKey() {
  return [
    'realtime-contact-analysis',
    '/realtime-contact-analysis/analysis-segments',
    'POST',
  ] as const
}

export function getPostRealtimeContactAnalysisAnalysisSegmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>[0]
      options?: Parameters<
        (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealtimeContactAnalysisAnalysisSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['realtime-contact-analysis']['analysis-segments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRealtimeContactAnalysisAnalysisSegments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
          >[0]
          options?: Parameters<
            (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealtimeContactAnalysisAnalysisSegmentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
