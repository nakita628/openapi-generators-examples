import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function get_20140605Key() {
  return ['2014-06-05'] as const
}

export function getPost20140605EventsXAmzClientContextMutationKey() {
  return ['2014-06-05', '/2014-06-05/events#x-amz-Client-Context', 'POST'] as const
}

export function getPost20140605EventsXAmzClientContextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>[0]
      options: Parameters<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20140605EventsXAmzClientContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2014-06-05']['events#x-amz-Client-Context'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPost20140605EventsXAmzClientContext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>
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
              ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']
            >[0]
            options: Parameters<
              (typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']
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
    const mutationDefaults = getPost20140605EventsXAmzClientContextMutationOptions<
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
