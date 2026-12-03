import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVisitorIdentificationKey() {
  return ['visitor-identification'] as const
}

export function getPostVisitorIdentification202609TokensCreateKey() {
  return [
    'visitor-identification',
    '/visitor-identification/2026-09/tokens/create',
    'POST',
  ] as const
}

export function usePostVisitorIdentification202609TokensCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVisitorIdentification202609TokensCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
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
              (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['visitor-identification'][
          '2026-09'
        ].tokens.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
