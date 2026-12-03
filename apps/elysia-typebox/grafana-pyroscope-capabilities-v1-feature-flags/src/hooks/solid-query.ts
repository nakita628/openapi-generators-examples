import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCapabilitiesV1FeatureFlagsServiceKey() {
  return ['capabilities.v1.FeatureFlagsService'] as const
}

export function getPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsMutationKey() {
  return [
    'capabilities.v1.FeatureFlagsService',
    '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
    'POST',
  ] as const
}

export function getPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
      >[0]
      options: Parameters<
        (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'capabilities.v1.FeatureFlagsService'
      ].GetFeatureFlags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']>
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
              ReturnType<
                (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
            >[0]
            options: Parameters<
              (typeof client)['capabilities.v1.FeatureFlagsService']['GetFeatureFlags']['post']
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
    const mutationDefaults = getPostCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsMutationOptions<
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
