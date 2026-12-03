import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostSegmentwriterV1SegmentWriterServicePush<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['segmentwriter.v1.SegmentWriterService']['Push']['post']>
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSegmentwriterV1SegmentWriterServicePushMutationOptions<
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
