import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPlaycustomappKey() {
  return ['playcustomapp'] as const
}

export function getPostPlaycustomappV1AccountsAccountCustomAppsKey() {
  return ['playcustomapp', '/playcustomapp/v1/accounts/{account}/customApps', 'POST'] as const
}

export function usePostPlaycustomappV1AccountsAccountCustomApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.playcustomapp.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlaycustomappV1AccountsAccountCustomAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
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
              ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.playcustomapp.v1.accounts>['customApps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.playcustomapp.v1
          .accounts(params)
          .customApps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
