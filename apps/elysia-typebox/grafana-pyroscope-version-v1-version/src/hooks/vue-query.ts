import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getVersionV1VersionKey() {
  return ['version.v1.Version'] as const
}

export function getPostVersionV1VersionVersionMutationKey() {
  return ['version.v1.Version', '/version.v1.Version/Version', 'POST'] as const
}

export function getPostVersionV1VersionVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[0]
      options: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionV1VersionVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['version.v1.Version'].Version.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionV1VersionVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[0]
            options: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[1]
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
  const mutationDefaults = getPostVersionV1VersionVersionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
