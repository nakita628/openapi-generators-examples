import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3LogImpressionsKey() {
  return ['v3:logImpressions'] as const
}

export function getV3LogPlayerReportsKey() {
  return ['v3:logPlayerReports'] as const
}

export function getV3SamplePlayableLocationsKey() {
  return ['v3:samplePlayableLocations'] as const
}

export function getPostV3LogImpressionsKey() {
  return ['v3:logImpressions', '/v3:logImpressions', 'POST'] as const
}

export function usePostV3LogImpressions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v3:logImpressions']['post']>[0]
      options?: Parameters<(typeof client)['v3:logImpressions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3LogImpressionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v3:logImpressions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v3:logImpressions']['post']>[0]
        options?: Parameters<(typeof client)['v3:logImpressions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v3:logImpressions']['post']>[0]
            options?: Parameters<(typeof client)['v3:logImpressions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v3:logImpressions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3LogPlayerReportsKey() {
  return ['v3:logPlayerReports', '/v3:logPlayerReports', 'POST'] as const
}

export function usePostV3LogPlayerReports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v3:logPlayerReports']['post']>[0]
      options?: Parameters<(typeof client)['v3:logPlayerReports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3LogPlayerReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v3:logPlayerReports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v3:logPlayerReports']['post']>[0]
        options?: Parameters<(typeof client)['v3:logPlayerReports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v3:logPlayerReports']['post']>[0]
            options?: Parameters<(typeof client)['v3:logPlayerReports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v3:logPlayerReports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3SamplePlayableLocationsKey() {
  return ['v3:samplePlayableLocations', '/v3:samplePlayableLocations', 'POST'] as const
}

export function usePostV3SamplePlayableLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[0]
      options?: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3SamplePlayableLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v3:samplePlayableLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[0]
        options?: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[0]
            options?: Parameters<(typeof client)['v3:samplePlayableLocations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v3:samplePlayableLocations'].post(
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
