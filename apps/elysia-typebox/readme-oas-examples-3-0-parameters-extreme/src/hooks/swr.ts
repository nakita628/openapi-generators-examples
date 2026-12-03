import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingAllParamTypesIdId2Key() {
  return ['anything', '/anything/all-param-types/{id}/{id2}', 'POST'] as const
}

export function usePostAnythingAllParamTypesIdId2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.anything)['all-param-types']>[0],
  params2: Parameters<ReturnType<(typeof client.anything)['all-param-types']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingAllParamTypesIdId2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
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
              ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['all-param-types'](params)(params2).post(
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
