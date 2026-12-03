import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPlaycustomappKey() {
  return ['playcustomapp'] as const
}

export function getPostPlaycustomappV1AccountsAccountCustomAppsMutationKey() {
  return ['playcustomapp', '/playcustomapp/v1/accounts/{account}/customApps', 'POST'] as const
}

export function getPostPlaycustomappV1AccountsAccountCustomAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.playcustomapp.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaycustomappV1AccountsAccountCustomAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.playcustomapp.v1
        .accounts(params)
        .customApps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaycustomappV1AccountsAccountCustomApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.playcustomapp.v1.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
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
    const mutationDefaults = getPostPlaycustomappV1AccountsAccountCustomAppsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
