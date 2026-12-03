import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSegmentwriterV1SegmentWriterServiceKey() {
  return ['segmentwriter.v1.SegmentWriterService'] as const
}

export function getPostSegmentwriterV1SegmentWriterServicePushKey() {
  return [
    'segmentwriter.v1.SegmentWriterService',
    '/segmentwriter.v1.SegmentWriterService/Push',
    'POST',
  ] as const
}

export function usePostSegmentwriterV1SegmentWriterServicePush<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>[0]
      options: Parameters<
        (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSegmentwriterV1SegmentWriterServicePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
        >[0]
        options: Parameters<
          (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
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
              (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
            >[0]
            options: Parameters<
              (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['segmentwriter.v1.SegmentWriterService'].Push.post(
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
