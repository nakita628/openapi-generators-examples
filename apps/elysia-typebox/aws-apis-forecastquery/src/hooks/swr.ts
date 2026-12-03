import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAmazonForecastRuntimeQueryForecastKey() {
  return ['#X-Amz-Target=AmazonForecastRuntime.QueryForecast'] as const
}

export function getXAmzTargetAmazonForecastRuntimeQueryWhatIfForecastKey() {
  return ['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast'] as const
}

export function getPostXAmzTargetAmazonForecastRuntimeQueryForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecastRuntime.QueryForecast',
    '/#X-Amz-Target=AmazonForecastRuntime.QueryForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastRuntimeQueryForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastRuntimeQueryForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecastRuntime.QueryForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonForecastRuntimeQueryWhatIfForecastKey() {
  return [
    '#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast',
    '/#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonForecastRuntimeQueryWhatIfForecast<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonForecastRuntimeQueryWhatIfForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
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
              (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
