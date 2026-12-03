import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20140605Key() {
  return ['2014-06-05'] as const
}

export function getPost20140605EventsXAmzClientContextKey() {
  return ['2014-06-05', '/2014-06-05/events#x-amz-Client-Context', 'POST'] as const
}

export function usePost20140605EventsXAmzClientContext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>[0]
      options: Parameters<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20140605EventsXAmzClientContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>[0]
        options: Parameters<(typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']>[1]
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
              (typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']
            >[0]
            options: Parameters<
              (typeof client)['2014-06-05']['events#x-amz-Client-Context']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2014-06-05']['events#x-amz-Client-Context'].post(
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
