import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getSegmentwriterV1SegmentWriterServiceKey() {
  return ['segmentwriter.v1.SegmentWriterService'] as const
}

export function getPostSegmentwriterV1SegmentWriterServicePushMutationKey() {
  return [
    'segmentwriter.v1.SegmentWriterService',
    '/segmentwriter.v1.SegmentWriterService/Push',
    'POST',
  ] as const
}

export function getPostSegmentwriterV1SegmentWriterServicePushMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>[0]
      options: Parameters<
        (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSegmentwriterV1SegmentWriterServicePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['segmentwriter.v1.SegmentWriterService'].Push.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSegmentwriterV1SegmentWriterServicePush<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
            >[0]
            options: Parameters<
              (typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSegmentwriterV1SegmentWriterServicePushMutationOptions<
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
