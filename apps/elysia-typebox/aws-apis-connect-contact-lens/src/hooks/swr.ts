import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRealtimeContactAnalysisKey() {
  return ['realtime-contact-analysis'] as const
}

export function getPostRealtimeContactAnalysisAnalysisSegmentsKey() {
  return [
    'realtime-contact-analysis',
    '/realtime-contact-analysis/analysis-segments',
    'POST',
  ] as const
}

export function usePostRealtimeContactAnalysisAnalysisSegments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>[0]
      options?: Parameters<
        (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealtimeContactAnalysisAnalysisSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['realtime-contact-analysis']['analysis-segments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
        >[0]
        options?: Parameters<
          (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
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
              (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
            >[0]
            options?: Parameters<
              (typeof client)['realtime-contact-analysis']['analysis-segments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['realtime-contact-analysis']['analysis-segments'].post(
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
