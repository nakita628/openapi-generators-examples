import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getFilesKey() {
  return ['files'] as const
}

export function getPutFilesFilenameMutationKey() {
  return ['files', '/files/{filename}', 'PUT'] as const
}

export function getPutFilesFilenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutFilesFilename<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['put']>[0]
          options?: Parameters<ReturnType<typeof client.files>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutFilesFilenameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
