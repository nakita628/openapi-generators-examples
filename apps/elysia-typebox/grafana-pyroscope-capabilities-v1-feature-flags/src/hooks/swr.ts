import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCapabilitiesV1FeatureFlagsServiceKey() {
  return ['capabilities.v1.FeatureFlagsService'] as const
}

export function getPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsKey() {
  return [
    'capabilities.v1.FeatureFlagsService',
    '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
    'POST',
  ] as const
}

export function usePostCapabilitiesV1FeatureFlagsServiceGetFeatureFlags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
      >[0]
      options: Parameters<
        (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
        >[0]
        options: Parameters<
          (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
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
              (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
            >[0]
            options: Parameters<
              (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'capabilities.v1.FeatureFlagsService'
        ].GetFeatureFlags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
