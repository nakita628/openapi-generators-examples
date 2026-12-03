import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostPlaycustomappV1AccountsAccountCustomApps<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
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
  })
}
