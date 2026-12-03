import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePost20140605EventsXAmzClientContext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20140605EventsXAmzClientContextMutationOptions<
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
