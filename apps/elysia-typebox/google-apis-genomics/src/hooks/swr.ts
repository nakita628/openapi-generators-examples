import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2alpha1Key() {
  return ['v2alpha1'] as const
}

export function getPostV2alpha1PipelinesRunKey() {
  return ['v2alpha1', '/v2alpha1/pipelines:run', 'POST'] as const
}

export function usePostV2alpha1PipelinesRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[0]
      options?: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alpha1PipelinesRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[0]
        options?: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[0]
            options?: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha1['pipelines:run'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alpha1NameKey(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha1', '/v2alpha1/{name}', params, keyArgs] as const
}

export function useGetV2alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alpha1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alpha1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
