import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAppinstallsKey() {
  return ['appinstalls'] as const
}

export function getDeleteAppinstalls202609ExternalInstallMutationKey() {
  return ['appinstalls', '/appinstalls/2026-09/external-install', 'DELETE'] as const
}

export function getDeleteAppinstalls202609ExternalInstallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.appinstalls)['2026-09']['external-install']['delete']>[0]
      options?: Parameters<(typeof client.appinstalls)['2026-09']['external-install']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppinstalls202609ExternalInstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appinstalls['2026-09']['external-install'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppinstalls202609ExternalInstall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>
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
              ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.appinstalls)['2026-09']['external-install']['delete']
            >[0]
            options?: Parameters<
              (typeof client.appinstalls)['2026-09']['external-install']['delete']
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
    const mutationDefaults = getDeleteAppinstalls202609ExternalInstallMutationOptions<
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
